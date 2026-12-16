import json
from pathlib import Path
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.db.models import F

from .models import (
    MakerProfile,
    TemplatePreset,
    UserDocument,
    DocumentExportLog,
    SupportTicket,
)


def _parse_json(request):
    try:
        if request.body:
            return json.loads(request.body.decode('utf-8'))
    except Exception:
        pass
    return request.POST.dict()


def _client_ip(request):
    xff = request.META.get('HTTP_X_FORWARDED_FOR')
    if xff:
        return xff.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR') or '127.0.0.1'


def api_root(request):
    return JsonResponse({
        'platform': 'Foyed Maker Document SaaS & Canva Studio API',
        'status': 'online',
        'admin_panel': '/admin/',
        'endpoints': {
            'dashboard_stats': '/api/dashboard/stats/',
            'templates': '/api/templates/',
            'documents': '/api/documents/',
            'log_export': '/api/exports/log/',
            'support': '/api/support/',
            'auth': {
                'login': '/api/auth/login/',
                'register': '/api/auth/register/',
                'me': '/api/auth/me/',
                'logout': '/api/auth/logout/',
            },
        },
    })


def dashboard_stats(request):
    return JsonResponse({
        'status': 'online',
        'templates_total': TemplatePreset.objects.filter(is_active=True).count(),
        'documents_total': UserDocument.objects.count(),
        'exports_total': DocumentExportLog.objects.count(),
        'users_total': User.objects.count(),
        'open_tickets': SupportTicket.objects.filter(status='open').count(),
    })


def template_list(request):
    qs = TemplatePreset.objects.filter(is_active=True)
    category = request.GET.get('category')
    if category and category != 'all':
        qs = qs.filter(category=category)

    items = [
        {
            'id': t.slug,
            'db_id': t.id,
            'name': t.name,
            'category': t.category,
            'subtitle': t.subtitle,
            'badge': t.badge,
            'accent': t.accent_color,
            'bg': t.background_color,
            'font': t.font_family,
            'padding': t.page_padding,
            'html': t.html_content,
            'is_featured': t.is_featured,
            'usage_count': t.usage_count,
        }
        for t in qs
    ]
    return JsonResponse({'count': len(items), 'templates': items})


@csrf_exempt
def document_list_create(request):
    if request.method == 'GET':
        docs = UserDocument.objects.exclude(status='archived')[:50]
        data = [
            {
                'id': d.id,
                'title': d.title,
                'doc_type': d.doc_type,
                'status': d.status,
                'accent': d.accent_color,
                'bg': d.background_color,
                'font': d.font_family,
                'padding': d.page_padding,
                'html': d.html_snapshot,
                'download_count': d.download_count,
                'updated_at': d.updated_at.isoformat(),
            }
            for d in docs
        ]
        return JsonResponse({'count': len(data), 'documents': data})

    if request.method == 'POST':
        data = _parse_json(request)
        title = (data.get('title') or 'Untitled Document').strip()[:180]
        doc_type = data.get('doc_type') or 'custom'
        tpl_slug = data.get('template_slug') or ''
        tpl_obj = TemplatePreset.objects.filter(slug=tpl_slug).first() if tpl_slug else None

        doc = UserDocument.objects.create(
            owner=request.user if request.user.is_authenticated else None,
            owner_email=(data.get('owner_email') or (request.user.email if request.user.is_authenticated else '')),
            template=tpl_obj,
            title=title,
            doc_type=doc_type if doc_type in dict(UserDocument.DOC_TYPE_CHOICES) else 'custom',
            status='published',
            accent_color=(data.get('accent') or '#4f46e5')[:20],
            background_color=(data.get('bg') or '#ffffff')[:20],
            font_family=(data.get('font') or "'Plus Jakarta Sans', sans-serif")[:120],
            page_padding=(data.get('padding') or '14mm 16mm')[:40],
            html_snapshot=data.get('html') or '',
            metadata_json=data.get('metadata') or {},
        )
        if tpl_obj:
            TemplatePreset.objects.filter(pk=tpl_obj.pk).update(usage_count=F('usage_count') + 1)

        return JsonResponse({
            'success': True,
            'id': doc.id,
            'title': doc.title,
            'message': 'Document saved to Django database.',
        }, status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def document_detail(request, pk):
    doc = UserDocument.objects.filter(pk=pk).first()
    if not doc:
        return JsonResponse({'error': 'Document not found'}, status=404)

    if request.method == 'DELETE':
        doc.delete()
        return JsonResponse({'success': True})

    if request.method in ('PUT', 'PATCH'):
        data = _parse_json(request)
        for field, key in [
            ('title', 'title'),
            ('status', 'status'),
            ('accent_color', 'accent'),
            ('background_color', 'bg'),
            ('font_family', 'font'),
            ('page_padding', 'padding'),
            ('html_snapshot', 'html'),
        ]:
            if key in data:
                setattr(doc, field, data[key])
        doc.save()
        return JsonResponse({'success': True, 'id': doc.id, 'title': doc.title})

    return JsonResponse({
        'id': doc.id,
        'title': doc.title,
        'doc_type': doc.doc_type,
        'status': doc.status,
        'accent': doc.accent_color,
        'bg': doc.background_color,
        'font': doc.font_family,
        'padding': doc.page_padding,
        'html': doc.html_snapshot,
    })


@csrf_exempt
def log_export(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST required'}, status=405)

    data = _parse_json(request)
    fmt = (data.get('format') or 'pdf').lower()
    if fmt not in dict(DocumentExportLog.FORMAT_CHOICES):
        fmt = 'pdf'
    filename = (data.get('filename') or 'Foyed_Document.pdf')[:200]
    tpl_slug = (data.get('template_slug') or '')[:80]
    doc_id = data.get('document_id')
    doc_obj = UserDocument.objects.filter(pk=doc_id).first() if doc_id else None

    if doc_obj:
        UserDocument.objects.filter(pk=doc_obj.pk).update(download_count=F('download_count') + 1)
    if tpl_slug:
        TemplatePreset.objects.filter(slug=tpl_slug).update(usage_count=F('usage_count') + 1)
    if request.user.is_authenticated:
        profile, _ = MakerProfile.objects.get_or_create(user=request.user)
        MakerProfile.objects.filter(pk=profile.pk).update(total_exports=F('total_exports') + 1)

    log = DocumentExportLog.objects.create(
        document=doc_obj,
        template_slug=tpl_slug,
        user=request.user if request.user.is_authenticated else None,
        export_format=fmt,
        filename=filename,
        ip_address=_client_ip(request),
    )
    return JsonResponse({'success': True, 'log_id': log.id}, status=201)


@csrf_exempt
def support_ticket_create(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST required'}, status=405)
    data = _parse_json(request)
    name = (data.get('name') or 'Visitor').strip()[:120]
    email = (data.get('email') or '').strip()
    subject = (data.get('subject') or 'Support Inquiry').strip()[:200]
    message = (data.get('message') or '').strip()
    if not email or not message:
        return JsonResponse({'error': 'Email and message are required.'}, status=400)
    ticket = SupportTicket.objects.create(name=name, email=email, subject=subject, message=message)
    return JsonResponse({'success': True, 'ticket_id': ticket.id}, status=201)


@csrf_exempt
def auth_login_api(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST required'}, status=405)
    data = _parse_json(request)
    identifier = (data.get('email') or data.get('username') or '').strip()
    password = data.get('password') or ''

    user = User.objects.filter(email__iexact=identifier).first() or User.objects.filter(username__iexact=identifier).first()
    if not user:
        return JsonResponse({'error': 'Invalid credentials.'}, status=401)

    authed = authenticate(request, username=user.username, password=password)
    if not authed:
        return JsonResponse({'error': 'Invalid email or password.'}, status=401)

    login(request, authed)
    profile, _ = MakerProfile.objects.get_or_create(user=authed)
    return JsonResponse({
        'success': True,
        'user': {
            'id': authed.id,
            'username': authed.username,
            'email': authed.email,
            'full_name': authed.get_full_name() or authed.username,
            'is_staff': authed.is_staff,
            'plan': profile.plan,
        },
    })


@csrf_exempt
def auth_register_api(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST required'}, status=405)
    data = _parse_json(request)
    full_name = (data.get('name') or data.get('full_name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''

    if not email or len(password) < 6:
        return JsonResponse({'error': 'Valid email and password (6+ chars) required.'}, status=400)
    if User.objects.filter(email__iexact=email).exists():
        return JsonResponse({'error': 'An account with this email already exists.'}, status=400)

    base_username = email.split('@')[0][:24] or 'makeruser'
    username = base_username
    counter = 1
    while User.objects.filter(username=username).exists():
        username = f'{base_username}{counter}'
        counter += 1

    parts = full_name.split(' ', 1)
    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
        first_name=parts[0] if parts else '',
        last_name=parts[1] if len(parts) > 1 else '',
    )
    MakerProfile.objects.create(user=user, plan='free')
    login(request, user)
    return JsonResponse({
        'success': True,
        'user': {
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'full_name': user.get_full_name() or user.username,
            'plan': 'free',
        },
    }, status=201)


def auth_me_api(request):
    if not request.user.is_authenticated:
        return JsonResponse({'authenticated': False}, status=401)
    profile, _ = MakerProfile.objects.get_or_create(user=request.user)
    return JsonResponse({
        'authenticated': True,
        'user': {
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'full_name': request.user.get_full_name() or request.user.username,
            'is_staff': request.user.is_staff,
            'plan': profile.plan,
        },
    })


@csrf_exempt
def auth_logout_api(request):
    logout(request)
    return JsonResponse({'success': True})


def frontend_page(request, page_name='index.html'):
    """Serves Foyed Maker static HTML pages seamlessly from d:\\FOYED\\."""
    frontend_dir = Path(__file__).resolve().parent.parent.parent
    clean_name = (page_name or 'index.html').strip('/')
    if not clean_name.endswith('.html'):
        clean_name = f'{clean_name}.html'

    target = frontend_dir / clean_name
    if target.exists() and target.is_file():
        return HttpResponse(target.read_text(encoding='utf-8'), content_type='text/html; charset=utf-8')

    fallback = frontend_dir / 'index.html'
    if fallback.exists():
        return HttpResponse(fallback.read_text(encoding='utf-8'), content_type='text/html; charset=utf-8')
    return HttpResponse('Page Not Found', status=404)
