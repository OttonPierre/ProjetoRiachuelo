from django.urls import path
from . import views

urlpatterns = [
    path('dashboard/', views.api_dashboard, name='api_dashboard'),
    path('adocoes/', views.api_adocoes, name='api_adocoes'),
    path('desaparecidos/', views.api_desaparecidos, name='api_desaparecidos'),
    path('adocoes/<int:pk>/adotar/', views.api_marcar_adotado, name='api_marcar_adotado'),
    path('animais/<int:pk>/', views.api_excluir_animal, name='api_excluir_animal'),
]
