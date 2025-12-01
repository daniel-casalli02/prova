-- CreateTable
CREATE TABLE "transporte" (
    "id" SERIAL NOT NULL,
    "linha" TEXT NOT NULL,
    "origem" TEXT NOT NULL,
    "destino" TEXT NOT NULL,
    "horario" INTEGER NOT NULL,
    "tarifa" INTEGER NOT NULL,
    "veiculo" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "transporte_pkey" PRIMARY KEY ("id")
);
