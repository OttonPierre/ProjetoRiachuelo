from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response


def _auth_payload(user, token):
    return {
        'token': token.key,
        'email': user.email,
        'is_admin': bool(user.is_staff or user.is_superuser),
    }


@api_view(['POST'])
@permission_classes([AllowAny])
def api_login(request):
    email = (request.data.get('email') or '').strip().lower()
    password = request.data.get('password') or ''

    user = User.objects.filter(email__iexact=email).first() if email else None
    if not user or not user.is_active or not user.check_password(password):
        return Response(
            {'erro': 'E-mail ou senha inválidos.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    token, _ = Token.objects.get_or_create(user=user)
    return Response(_auth_payload(user, token), status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def api_registrar(request):
    email = (request.data.get('email') or '').strip().lower()
    password = request.data.get('password') or ''
    first_name = (request.data.get('first_name') or '').strip()
    telefone = (request.data.get('telefone') or '').strip()
    cidade = (request.data.get('cidade') or '').strip()

    if not email or not password:
        return Response(
            {'erro': 'E-mail e senha são obrigatórios.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if len(password) < 6:
        return Response(
            {'erro': 'A senha deve ter pelo menos 6 caracteres.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(email__iexact=email).exists() or User.objects.filter(username__iexact=email).exists():
        return Response(
            {'erro': 'Este e-mail já está cadastrado.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=first_name,
    )
    user.perfil.telefone = telefone
    user.perfil.cidade = cidade
    user.perfil.save()

    token, _ = Token.objects.get_or_create(user=user)
    return Response(_auth_payload(user, token), status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def api_me(request):
    return Response({
        'email': request.user.email,
        'is_admin': bool(request.user.is_staff or request.user.is_superuser),
    })
