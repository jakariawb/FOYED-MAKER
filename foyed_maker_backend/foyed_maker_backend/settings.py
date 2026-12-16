"""
Django settings for foyed_maker_backend project (Foyed Maker Document SaaS & Canva Studio).
"""

from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get(
    'FOYED_MAKER_SECRET_KEY',
    'foyed-maker-dev-secret-change-in-production-2026'
)

DEBUG = os.environ.get('DEBUG', 'True').lower() in ('true', '1')

ALLOWED_HOSTS = ['*']

INSTALLED_APPS = [
    # Luxury Django Admin Theme
    'jazzmin',

    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Django REST Framework
    'rest_framework',

    # Foyed Maker Core App
    'maker_studio.apps.MakerStudioConfig',
]

MIDDLEWARE = [
    'foyed_maker_backend.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'foyed_maker_backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'foyed_maker_backend.wsgi.application'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Dhaka'
USE_I18N = True
USE_TZ = True

STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DATA_UPLOAD_MAX_MEMORY_SIZE = 25 * 1024 * 1024
FILE_UPLOAD_MAX_MEMORY_SIZE = 25 * 1024 * 1024

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.BasicAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
}

# ==============================================================================
# Jazzmin Admin Panel Configuration
# ==============================================================================
JAZZMIN_SETTINGS = {
    'site_title': 'Foyed Maker Admin',
    'site_header': 'Foyed Maker',
    'site_brand': 'Foyed Maker Studio Admin',
    'welcome_sign': 'Foyed Maker Document SaaS & Template Control Center',
    'copyright': 'Foyed Maker International Ltd.',
    'search_model': ['maker_studio.TemplatePreset', 'maker_studio.UserDocument', 'auth.User'],
    'user_avatar': None,
    'topmenu_links': [
        {'name': 'Dashboard', 'url': 'admin:index', 'permissions': ['auth.view_user']},
        {'name': 'Templates', 'url': '/admin/maker_studio/templatepreset/'},
        {'name': 'User Documents', 'url': '/admin/maker_studio/userdocument/'},
        {'name': 'Export Logs', 'url': '/admin/maker_studio/documentexportlog/'},
        {'name': 'Users & Plans', 'url': '/admin/auth/user/'},
        {'name': 'Open Canva Studio ↗', 'url': '/cv-maker.html', 'new_window': True},
        {'name': 'Live Website ↗', 'url': '/', 'new_window': True},
    ],
    'show_sidebar': True,
    'navigation_expanded': True,
    'order_with_respect_to': ['maker_studio', 'auth'],
    'custom_links': {
        'maker_studio': [
            {
                'name': 'Featured Templates',
                'url': '/admin/maker_studio/templatepreset/?is_featured__exact=1',
                'icon': 'fas fa-star text-warning',
            },
            {
                'name': 'Open Support Tickets',
                'url': '/admin/maker_studio/supportticket/?status__exact=open',
                'icon': 'fas fa-life-ring text-info',
            },
        ],
    },
    'icons': {
        'auth': 'fas fa-users-cog',
        'auth.user': 'fas fa-user',
        'auth.Group': 'fas fa-users',
        'maker_studio.TemplatePreset': 'fas fa-layer-group',
        'maker_studio.UserDocument': 'fas fa-file-alt',
        'maker_studio.DocumentExportLog': 'fas fa-file-download',
        'maker_studio.MakerProfile': 'fas fa-id-badge',
        'maker_studio.SupportTicket': 'fas fa-headset',
        'maker_studio.SiteAnnouncement': 'fas fa-bullhorn',
    },
    'default_icon_parents': 'fas fa-chevron-circle-right',
    'default_icon_children': 'fas fa-circle',
    'related_modal_active': False,
    'use_google_fonts_cdn': False,
    'show_ui_builder': False,
}

JAZZMIN_UI_TWEAKS = {
    'theme': 'darkly',
    'default_theme_mode': 'dark',
    'navbar': 'navbar-dark',
    'brand_colour': 'navbar-dark',
    'accent': 'accent-indigo',
    'sidebar': 'sidebar-dark-indigo',
    'navbar_fixed': True,
    'sidebar_fixed': True,
}
