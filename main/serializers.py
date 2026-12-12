from rest_framework import serializers
from .models import Adocao, Animal, Desaparecido


class AnimalSerializer(serializers.ModelSerializer):
    porte_display = serializers.CharField(source='get_porte_display', read_only=True)
    sexo_display = serializers.CharField(source='get_sexo_display', read_only=True)

    class Meta:
        model = Animal
        fields = [
            'id', 'nome', 'idade', 'especie', 'raca',
            'porte', 'porte_display', 'sexo', 'sexo_display',
            'descricao_animal', 'foto',
        ]


class AdocaoSerializer(serializers.ModelSerializer):
    animal = AnimalSerializer(read_only=True)

    class Meta:
        model = Adocao
        fields = ['id', 'animal', 'contato', 'data_publicacao', 'adotado']


class DesaparecidoSerializer(serializers.ModelSerializer):
    animal = AnimalSerializer(read_only=True)

    class Meta:
        model = Desaparecido
        fields = ['id', 'animal', 'contato', 'data_desaparecimento', 'descricao_desaparecido']
