import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main(){
    await prisma.transporte.createMany({
        data: [
            {
              linha: 'Linha A',
              origem: 'São Paulo',
              destino: 'Rio de Janeiro',
              horario: 'madrugada',
              tarifa: 150,
              veiculo: 'Ônibus',
              status: 'ativo',
            },
            {
              linha: 'Linha B',
              origem: 'Belo Horizonte',
              destino: 'Vitória',
              horario: 'tarde',
              tarifa: 80,
              veiculo: 'Van',
              status: 'ativo',
            },
            {
              linha: 'Linha C',
              origem: 'Curitiba',
              destino: 'Florianópolis',
              horario: 'noite',
              tarifa: 100,
              veiculo: 'Micro-ônibus',
              status: 'ativo',
            },
            {
              linha: 'Linha D',
              origem: 'Salvador',
              destino: 'Recife',
              horario: 'manhã',
              tarifa: 120,
              veiculo: 'Ônibus',
              status: 'inativo',
            },
            {
              linha: 'Linha E',
              origem: 'Fortaleza',
              destino: 'Natal',
              horario: 'madrugada',
              tarifa: 90,
              veiculo: 'Van',
              status: 'ativo',
            },
            {
              linha: 'Linha F',
              origem: 'Manaus',
              destino: 'Porto Velho',
              horario: 'tarde',
              tarifa: 130,
              veiculo: 'Ônibus',
              status: 'ativo',
            },
            {
              linha: 'Linha G',
              origem: 'Florianópolis',
              destino: 'Porto Alegre',
              horario: 'noite',
              tarifa: 75,
              veiculo: 'Micro-ônibus',
              status: 'ativo',
            },
            {
              linha: 'Linha H',
              origem: 'São Paulo',
              destino: 'Belo Horizonte',
              horario: 'manhã',
              tarifa: 110,
              veiculo: 'Ônibus',
              status: 'inativo',
            },
            {
              linha: 'Linha I',
              origem: 'Recife',
              destino: 'Salvador',
              horario: 'madrugada',
              tarifa: 140,
              veiculo: 'Van',
              status: 'ativo',
            },
            {
              linha: 'Linha J',
              origem: 'Rio de Janeiro',
              destino: 'Curitiba',
              horario: 'tarde',
              tarifa: 95,
              veiculo: 'Ônibus',
              status: 'ativo',
            },
          ]
    })
}

console.log("Seed feito com sucesso!")

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })