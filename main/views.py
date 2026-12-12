from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes, permission_classes
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, BasePermission
from rest_framework.response import Response

from .models import Adocao, Animal, Desaparecido
from .serializers import AdocaoSerializer, AnimalSerializer, DesaparecidoSerializer


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and (request.user.is_staff or request.user.is_superuser)
        )


def _validar_post_animal(request):
    if not request.user.is_authenticated:
        return None, Response(
            {'detail': 'Autenticação necessária.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    serializer = AnimalSerializer(data=request.data)
    if not serializer.is_valid():
        return None, Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    return serializer, None


@api_view(['GET'])
@permission_classes([IsAdmin])
def api_dashboard(request):
    adocoes = Adocao.objects.select_related('animal').order_by('-id')
    desaparecidos = Desaparecido.objects.select_related('animal').order_by('-id')
    return Response({
        'adocoes': AdocaoSerializer(adocoes, many=True, context={'request': request}).data,
        'meus_desaparecidos': DesaparecidoSerializer(
            desaparecidos, many=True, context={'request': request}
        ).data,
    })


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
@parser_classes([MultiPartParser, FormParser])
def api_adocoes(request):
    if request.method == 'GET':
        adocoes = Adocao.objects.filter(adotado=False).select_related('animal').order_by('-id')
        return Response(AdocaoSerializer(adocoes, many=True, context={'request': request}).data)

    serializer, erro = _validar_post_animal(request)
    if erro:
        return erro

    animal = serializer.save()
    contato = (request.data.get('contato') or '').strip()
    if not contato and hasattr(request.user, 'perfil'):
        contato = request.user.perfil.telefone

    adocao = Adocao.objects.create(animal=animal, usuario=request.user, contato=contato)
    return Response(
        AdocaoSerializer(adocao, context={'request': request}).data,
        status=status.HTTP_201_CREATED,
    )


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
@parser_classes([MultiPartParser, FormParser])
def api_desaparecidos(request):
    if request.method == 'GET':
        desaparecidos = Desaparecido.objects.select_related('animal').order_by('-id')
        return Response(
            DesaparecidoSerializer(desaparecidos, many=True, context={'request': request}).data
        )

    serializer, erro = _validar_post_animal(request)
    if erro:
        return erro

    contato = request.data.get('contato')
    data_desaparecimento = request.data.get('data_desaparecimento')
    descricao_desaparecido = request.data.get('descricao_desaparecido')
    if not all([contato, data_desaparecimento, descricao_desaparecido]):
        return Response(
            {'erro': 'Preencha todos os dados do desaparecimento.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    animal = serializer.save()
    desaparecido = Desaparecido.objects.create(
        animal=animal,
        usuario=request.user,
        contato=contato,
        data_desaparecimento=data_desaparecimento,
        descricao_desaparecido=descricao_desaparecido,
    )
    return Response(
        DesaparecidoSerializer(desaparecido, context={'request': request}).data,
        status=status.HTTP_201_CREATED,
    )


@api_view(['PATCH'])
@permission_classes([IsAdmin])
def api_marcar_adotado(request, pk):
    adocao = get_object_or_404(Adocao, pk=pk)
    adocao.adotado = True
    adocao.save()
    return Response({'status': 'adotado'}, status=status.HTTP_200_OK)


@api_view(['DELETE'])
@permission_classes([IsAdmin])
def api_excluir_animal(request, pk):
    animal = get_object_or_404(Animal, pk=pk)
    animal.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
