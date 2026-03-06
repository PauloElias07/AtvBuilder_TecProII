#Composição da roupa

class Tipo:
    def __init__(self, tecido):
        self.tecido = tecido

class Tamanho:
    def __init__(self, numero):
        self.numero = numero

class Cor:
    def __init__(self, variacao):
        self.variacao = variacao

class Preco:
    def __init__(self, real):
        self.real = real

#Builder 
class RoupaBuilder:
    def __init__(self):
        self.tipo = None
        self.tamanho = None
        self.rodas = None
        self.interior = None

    def addTipo(self, tecido):
        self.tipo = Tipo(tecido)
        return self
    
    def addTamanho(self, numero):
        self.tamanho = Tamanho(numero)
        return self
    
    def addCor(self, variacao):
        self.cor = Cor(variacao)
        return self
    
    def addPreco(self, real):
        self.preco = Preco(real)
        return self
    
    def confeccionar(self):
        return Roupa(self.tipo,
                     self.tamanho,
                     self.cor,
                     self.preco)
    
class Roupa:
    def __init__(self, tipo, tamanho, cor, preco):
        self.tipo = tipo
        self.tamanho = tamanho
        self.cor = cor
        self.preco = preco

    def mostrarDetalhes(self):
        print(f"Esta roupa é do tipo: {self.tipo.tecido}, seu tamanho é: {self.tamanho.numero}, da cor: {self.cor.variacao}, e custa um total de: {self.preco.real} ")


#Cliente - Usando o builder para confeccionar uma roupa

builder = RoupaBuilder()

roupa1 = builder\
    .addTipo("Poliester")\
    .addTamanho("M")\
    .addCor("Verde")\
    .addPreco(39.99)\
    .confeccionar()

roupa2 = builder\
    .addTipo("Algodão")\
    .addTamanho("G")\
    .addCor("Cinza")\
    .addPreco(48,99)\
    .confeccionar()


roupa1.mostrarDetalhes()
roupa2.mostrarDetalhes()