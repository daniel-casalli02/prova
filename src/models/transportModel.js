import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const encontreTodos = async () => {
    return await prisma.transporte.findMany({
        orderBy: { id: 'asc' }
    });
}

export const linha = async (categoria) => {
    return await prisma.transporte.findMany({
        where: { linha: String(linha) }
    })
}

export const horario = async (categoria) => {
    return await prisma.transporte.findMany({
        where: { horario: Number(horario) }
    })
}

export const destino = async (categoria) => {
    return await prisma.transporte.findMany({
        where: { destino: String(destino) }
    })
}

export const origem = async (categoria) => {
    return await prisma.transporte.findMany({
        where: { origem: String(origem) }
    })
}

export const status = async (disponivel) => {
    return await prisma.transporte.findMany({
        where: { status: String(status) }
    })
}


export const encontreUm = async (id) => {
    return await prisma.transporte.findUnique({
        where: { id: Number(id) }
    })
}

export const criar = async (dado) => {
    return await prisma.transporte.create({
        data: {
            id: dado.id,
            linha: dado.linha,
            origem: dado.origem,
            destino: dado.destino,
            horario: dado.horario,
            tarifa: dado.tarifa,
            veiculo: dado.veiculo,
            status: dado.status
        }
    })
}

export const deletar = async (id) => {
    return await prisma.transporte.delete({
        where: { id: Number(id) }
    })
}

export const atualizar = async (id, dado) => {
    return await prisma.transporte.update({
        where: { id: Number(id) },
        data: {
            ...(dado.id && { id: dado.id }),
            ...(dado.origem && {origem: dado.origem}),
            ...(dado.linha && {linha: dado.linha}),
            ...(dado.destino && {destino: dado.destino}),
            ...(dado.horario && {horario: dado.horario}),
            ...(dado.tarifa && {tarifa: dado.tarifa}),
            ...(dado.veiculo && {veiculo: dado.veiculo}),
            ...(dado.status && {status: dado.status})
        }
    })
}

