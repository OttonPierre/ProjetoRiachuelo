from django.contrib.auth.models import User
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver


class Perfil(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='perfil')
    telefone = models.CharField('WhatsApp / Telefone', max_length=20, blank=True)
    cidade = models.CharField('Cidade', max_length=100, blank=True)

    def __str__(self):
        return self.user.email or self.user.username


@receiver(post_save, sender=User)
def criar_perfil_usuario(sender, instance, created, **kwargs):
    if created:
        Perfil.objects.get_or_create(user=instance)
