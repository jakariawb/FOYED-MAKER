from django.urls import path
from . import views

urlpatterns = [
    path('', views.api_root, name='maker_api_root'),
    path('dashboard/stats/', views.dashboard_stats, name='maker_dashboard_stats'),
    path('templates/', views.template_list, name='maker_template_list'),
    path('documents/', views.document_list_create, name='maker_document_list_create'),
    path('documents/<int:pk>/', views.document_detail, name='maker_document_detail'),
    path('exports/log/', views.log_export, name='maker_log_export'),
    path('support/', views.support_ticket_create, name='maker_support_ticket'),
    path('auth/login/', views.auth_login_api, name='maker_auth_login'),
    path('auth/register/', views.auth_register_api, name='maker_auth_register'),
    path('auth/me/', views.auth_me_api, name='maker_auth_me'),
    path('auth/logout/', views.auth_logout_api, name='maker_auth_logout'),
]
