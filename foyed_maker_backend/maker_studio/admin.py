from django.contrib import admin
from django.utils.html import format_html
from .models import (
    MakerProfile,
    TemplatePreset,
    UserDocument,
    DocumentExportLog,
    SupportTicket,
    SiteAnnouncement,
)


@admin.register(MakerProfile)
class MakerProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'plan', 'organization', 'phone', 'is_verified', 'total_exports', 'created_at')
    list_filter = ('plan', 'is_verified')
    search_fields = ('user__username', 'user__email', 'organization', 'phone')
    list_editable = ('plan', 'is_verified')


@admin.register(TemplatePreset)
class TemplatePresetAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'slug',
        'category',
        'color_swatch',
        'badge',
        'is_featured',
        'is_active',
        'usage_count',
        'sort_order',
    )
    list_filter = ('category', 'is_active', 'is_featured')
    search_fields = ('name', 'slug', 'subtitle')
    prepopulated_fields = {'slug': ('name',)}
    list_editable = ('is_featured', 'is_active', 'sort_order')
    actions = ['activate_templates', 'deactivate_templates', 'feature_templates']

    def color_swatch(self, obj):
        return format_html(
            '<span style="display:inline-flex;align-items:center;gap:6px;">'
            '<span style="width:14px;height:14px;border-radius:4px;background:{};border:1px solid #cbd5e1;display:inline-block;"></span>'
            '<code>{}</code></span>',
            obj.accent_color,
            obj.accent_color,
        )
    color_swatch.short_description = 'Accent'

    @admin.action(description='Activate selected templates')
    def activate_templates(self, request, queryset):
        queryset.update(is_active=True)

    @admin.action(description='Deactivate selected templates')
    def deactivate_templates(self, request, queryset):
        queryset.update(is_active=False)

    @admin.action(description='Mark selected templates as Featured')
    def feature_templates(self, request, queryset):
        queryset.update(is_featured=True)


@admin.register(UserDocument)
class UserDocumentAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'doc_type',
        'status',
        'owner_display',
        'template',
        'download_count',
        'updated_at',
    )
    list_filter = ('doc_type', 'status', 'created_at')
    search_fields = ('title', 'owner__username', 'owner__email', 'owner_email')
    list_editable = ('status',)
    readonly_fields = ('created_at', 'updated_at')
    actions = ['mark_published', 'archive_documents']

    def owner_display(self, obj):
        if obj.owner:
            return obj.owner.email or obj.owner.username
        return obj.owner_email or 'Guest Studio User'
    owner_display.short_description = 'Owner'

    @admin.action(description='Mark selected documents as Published / Ready')
    def mark_published(self, request, queryset):
        queryset.update(status='published')

    @admin.action(description='Archive selected documents')
    def archive_documents(self, request, queryset):
        queryset.update(status='archived')


@admin.register(DocumentExportLog)
class DocumentExportLogAdmin(admin.ModelAdmin):
    list_display = ('filename', 'export_format', 'template_slug', 'user', 'ip_address', 'created_at')
    list_filter = ('export_format', 'created_at')
    search_fields = ('filename', 'template_slug', 'user__username', 'user__email')
    readonly_fields = ('document', 'template_slug', 'user', 'export_format', 'filename', 'ip_address', 'created_at')


@admin.register(SupportTicket)
class SupportTicketAdmin(admin.ModelAdmin):
    list_display = ('subject', 'name', 'email', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('subject', 'name', 'email', 'message')
    list_editable = ('status',)
    actions = ['mark_resolved']

    @admin.action(description='Mark selected tickets as Resolved')
    def mark_resolved(self, request, queryset):
        queryset.update(status='resolved')


@admin.register(SiteAnnouncement)
class SiteAnnouncementAdmin(admin.ModelAdmin):
    list_display = ('badge_text', 'message', 'cta_label', 'is_active', 'updated_at')
    list_editable = ('is_active',)
