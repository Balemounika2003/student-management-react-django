from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    RegisterView, LoginView, LogoutView, MeView,
    DashboardView, StudentViewSet, export_csv_view,
)

router = DefaultRouter()
router.register(r'students', StudentViewSet, basename='student')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='api_register'),
    path('auth/login/', LoginView.as_view(), name='api_login'),
    path('auth/logout/', LogoutView.as_view(), name='api_logout'),
    path('auth/me/', MeView.as_view(), name='api_me'),

    path('dashboard/', DashboardView.as_view(), name='api_dashboard'),
    path('students/export-csv/', export_csv_view, name='api_export_csv'),

    path('', include(router.urls)),
]
