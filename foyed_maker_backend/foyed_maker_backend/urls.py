"""
URL configuration for foyed_maker_backend project.
"""

from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.static import serve
from maker_studio import views as maker_views

urlpatterns = [
    # Django Admin Panel (Jazzmin)
    path('admin/', admin.site.urls),

    # Maker Studio REST API
    path('api/', include('maker_studio.urls')),

    # Frontend HTML Pages
    path('', maker_views.frontend_page, {'page_name': 'index.html'}, name='home'),
    path('cv-maker/', maker_views.frontend_page, {'page_name': 'cv-maker.html'}, name='cv_maker'),
    path('letter-maker/', maker_views.frontend_page, {'page_name': 'letter-maker.html'}, name='letter_maker'),
    path('invoice-maker/', maker_views.frontend_page, {'page_name': 'invoice-maker.html'}, name='invoice_maker'),
    path('templates/', maker_views.frontend_page, {'page_name': 'templates.html'}, name='templates_hub'),
    path('dashboard/', maker_views.frontend_page, {'page_name': 'dashboard.html'}, name='dashboard'),
    path('login/', maker_views.frontend_page, {'page_name': 'login.html'}, name='login'),
    path('<str:page_name>.html', maker_views.frontend_page, name='frontend_html'),
]

if settings.DEBUG:
    frontend_dir = settings.BASE_DIR.parent
    urlpatterns += [
        path('css/<path:path>', serve, {'document_root': frontend_dir / 'css'}),
        path('js/<path:path>', serve, {'document_root': frontend_dir / 'js'}),
        path('images/<path:path>', serve, {'document_root': frontend_dir / 'images'}),
        re_path(r'^(?:[^/]+/)+css/(?P<path>.*)$', serve, {'document_root': frontend_dir / 'css'}),
        re_path(r'^(?:[^/]+/)+js/(?P<path>.*)$', serve, {'document_root': frontend_dir / 'js'}),
    ]
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
