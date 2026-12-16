from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from maker_studio.models import (
    TemplatePreset,
    MakerProfile,
    SiteAnnouncement,
    UserDocument,
)


SEED_TEMPLATES = [
    ('modern-cv', 'Modern Executive CV', 'cv', 'Corporate, Tech & Business', 'CV • Popular', '#4f46e5', True, 1),
    ('classic-cv', 'Classic Traditional CV', 'cv', 'Academia, Law & Finance', 'CV • Formal', '#1e293b', True, 2),
    ('creative-cv', 'Creative Split CV', 'cv', 'Designers, Media & Marketers', 'CV • 2-Column', '#7c3aed', True, 3),
    ('designer-cv', 'Product Designer CV', 'cv', '2-Column ATS A4 Format', 'CV • ATS 98%', '#4f46e5', True, 4),
    ('cover-letter', 'Job Cover Letter', 'letter', 'Formal Application Letterhead', 'Letter', '#7c3aed', True, 5),
    ('tax-invoice', 'Freelance & Agency Invoice', 'invoice', 'Billing, VAT & Line Items', 'Invoice', '#0891b2', True, 6),
    ('mutual-nda', 'Standard Mutual NDA', 'agreement', 'Legal Agreement & Signatures', 'Agreement', '#0f172a', False, 7),
    ('achievement-cert', 'Achievement Certificate', 'certificate', 'Ornate Border & Gold Seal', 'Certificate', '#d97706', True, 8),
    ('admission-form', 'Registration & Admission Form', 'form', 'Structured Fields & Photo Slot', 'Form', '#2563eb', False, 9),
    ('business-proposal', 'Business Proposal Cover', 'agreement', 'Executive Pitch & Scope', 'Proposal', '#4338ca', False, 10),
    ('blank-canvas', 'Blank A4 Studio Sheet', 'blank', 'Build Your Own From Scratch', 'Custom', '#4f46e5', False, 11),
]


class Command(BaseCommand):
    help = 'Seeds initial Foyed Maker templates, superuser admin, and announcement.'

    def handle(self, *args, **options):
        admin_user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@foyedmaker.com',
                'is_staff': True,
                'is_superuser': True,
                'first_name': 'Foyed',
                'last_name': 'Admin',
            },
        )
        admin_user.is_staff = True
        admin_user.is_superuser = True
        if created:
            admin_user.set_password('admin123')
        admin_user.save()
        MakerProfile.objects.get_or_create(
            user=admin_user,
            defaults={'plan': 'enterprise', 'organization': 'Foyed Maker HQ', 'is_verified': True},
        )

        for slug, name, category, subtitle, badge, accent, featured, order in SEED_TEMPLATES:
            TemplatePreset.objects.update_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'category': category,
                    'subtitle': subtitle,
                    'badge': badge,
                    'accent_color': accent,
                    'is_active': True,
                    'is_featured': featured,
                    'sort_order': order,
                },
            )

        SiteAnnouncement.objects.get_or_create(
            badge_text='NEW RELEASE',
            defaults={
                'message': 'Foyed Maker 2.0 Canva Studio is live! Create CVs, Invoices & Letters in minutes.',
                'cta_label': 'Open Studio',
                'cta_url': 'cv-maker.html',
                'is_active': True,
            },
        )

        if UserDocument.objects.count() == 0:
            tpl = TemplatePreset.objects.filter(slug='modern-cv').first()
            UserDocument.objects.create(
                owner=admin_user,
                owner_email=admin_user.email,
                template=tpl,
                title='Sample Executive CV 2026',
                doc_type='cv',
                status='published',
                accent_color='#4f46e5',
            )

        self.stdout.write(self.style.SUCCESS('Seeded Foyed Maker templates, admin user (admin/admin123), and initial records.'))
