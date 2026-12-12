from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.api_login, name='api_login'),
    path('registrar/', views.api_registrar, name='api_registrar'),
    path('me/', views.api_me, name='api_me'),
]
