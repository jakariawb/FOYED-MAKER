from django.db import models
from django.contrib.auth.models import User


class MakerProfile(models.Model):
    PLAN_CHOICES = [
        ('free', 'Free Starter'),
        ('pro', 'Pro Studio'),
        ('enterprise', 'Enterprise Team'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='maker_profile')
    plan = models.CharField(max_length=20, choices=PLAN_CHOICES, default='free')
    organization = models.CharField(max_length=150, blank=True)
    phone = models.CharField(max_length=40, blank=True)
    is_verified = models.BooleanField(default=True)
    total_exports = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'User Profile & Plan'
        verbose_name_plural = 'User Profiles & Plans'

    def __str__(self):
        return f"{self.user.username} ({self.get_plan_display()})"


class TemplatePreset(models.Model):
    CATEGORY_CHOICES = [
        ('cv', 'CV / Resume'),
        ('letter', 'Letter / Application'),
        ('invoice', 'Invoice / Billing'),
        ('agreement', 'Agreement / NDA / Proposal'),
        ('certificate', 'Certificate'),
        ('form', 'Form / Survey'),
        ('blank', 'Blank Custom Canvas'),
    ]

    slug = models.SlugField(max_length=80, unique=True)
    name = models.CharField(max_length=140)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='cv')
    subtitle = models.CharField(max_length=200, blank=True)
    badge = models.CharField(max_length=50, default='Template')
    accent_color = models.CharField(max_length=20, default='#4f46e5')
    background_color = models.CharField(max_length=20, default='#ffffff')
    font_family = models.CharField(max_length=120, default="'Plus Jakarta Sans', sans-serif")
    page_padding = models.CharField(max_length=40, default='14mm 16mm')
    html_content = models.TextField(blank=True, help_text='Editable A4 HTML blocks rendered inside Canva Studio.')
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=10)
    usage_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['sort_order', 'id']
        verbose_name = 'Document Template'
        verbose_name_plural = 'Document Templates'

    def __str__(self):
        return f"{self.name} [{self.get_category_display()}]"


class UserDocument(models.Model):
    DOC_TYPE_CHOICES = [
        ('cv', 'CV / Resume'),
        ('letter', 'Formal Letter'),
        ('invoice', 'Invoice / Receipt'),
        ('agreement', 'Agreement / NDA'),
        ('certificate', 'Certificate'),
        ('form', 'Form / Application'),
        ('custom', 'Custom Canva Design'),
    ]
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published / Ready'),
        ('archived', 'Archived'),
    ]

    owner = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='maker_documents')
    owner_email = models.EmailField(blank=True)
    template = models.ForeignKey(TemplatePreset, on_delete=models.SET_NULL, null=True, blank=True, related_name='documents')
    title = models.CharField(max_length=180)
    doc_type = models.CharField(max_length=30, choices=DOC_TYPE_CHOICES, default='cv')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    accent_color = models.CharField(max_length=20, default='#4f46e5')
    background_color = models.CharField(max_length=20, default='#ffffff')
    font_family = models.CharField(max_length=120, default="'Plus Jakarta Sans', sans-serif")
    page_padding = models.CharField(max_length=40, default='14mm 16mm')
    html_snapshot = models.TextField(blank=True)
    metadata_json = models.JSONField(default=dict, blank=True)
    download_count = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']
        verbose_name = 'User Document'
        verbose_name_plural = 'User Documents'

    def __str__(self):
        return f"{self.title} ({self.get_doc_type_display()})"


class DocumentExportLog(models.Model):
    FORMAT_CHOICES = [
        ('pdf', 'PDF (A4)'),
        ('png', 'PNG Image'),
        ('docx', 'Word (DOCX)'),
        ('print', 'Direct Print'),
    ]

    document = models.ForeignKey(UserDocument, on_delete=models.SET_NULL, null=True, blank=True, related_name='export_logs')
    template_slug = models.CharField(max_length=80, blank=True)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    export_format = models.CharField(max_length=15, choices=FORMAT_CHOICES, default='pdf')
    filename = models.CharField(max_length=200)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Download / Export Log'
        verbose_name_plural = 'Download / Export Logs'

    def __str__(self):
        return f"{self.filename} [{self.export_format.upper()}]"


class SupportTicket(models.Model):
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('in_review', 'In Review'),
        ('resolved', 'Resolved'),
    ]

    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    admin_note = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Support Inquiry'
        verbose_name_plural = 'Support Inquiries'

    def __str__(self):
        return f"{self.subject} - {self.email}"


class SiteAnnouncement(models.Model):
    badge_text = models.CharField(max_length=40, default='NEW RELEASE')
    message = models.CharField(max_length=255)
    cta_label = models.CharField(max_length=60, default='Try Free Tools')
    cta_url = models.CharField(max_length=150, default='cv-maker.html')
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Site Announcement'
        verbose_name_plural = 'Site Announcements'

    def __str__(self):
        return self.message
