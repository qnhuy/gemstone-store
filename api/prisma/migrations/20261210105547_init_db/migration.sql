-- CreateEnum
CREATE TYPE "ProductType" AS ENUM ('JEWELRY', 'GEMSTONE');

-- CreateEnum
CREATE TYPE "ProductStatus" AS ENUM ('DRAFT', 'ACTIVE');

-- CreateEnum
CREATE TYPE "ProductTier" AS ENUM ('NORMAL', 'HIGH');

-- CreateEnum
CREATE TYPE "Locale" AS ENUM ('en', 'vi');

-- CreateTable
CREATE TABLE "products" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "weight" DECIMAL(12,2) NOT NULL,
    "price_on_request" BOOLEAN NOT NULL DEFAULT false,
    "type" "ProductType" NOT NULL DEFAULT 'GEMSTONE',
    "status" "ProductStatus" NOT NULL DEFAULT 'DRAFT',
    "tier" "ProductTier" NOT NULL DEFAULT 'NORMAL',
    "origin" TEXT,
    "images" TEXT[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_translations" (
    "id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "locale" "Locale" NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "meta_title" TEXT,
    "meta_description" TEXT,

    CONSTRAINT "product_translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "product_variants" (
    "id" UUID NOT NULL,
    "product_id" UUID NOT NULL,
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "price" DECIMAL(12,2),
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "sku" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "image" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_variants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gemstone_details" (
    "product_id" UUID NOT NULL,
    "cutting_style_id" UUID NOT NULL,
    "shape_id" UUID NOT NULL,
    "carat_weight" DOUBLE PRECISION NOT NULL,
    "color_grade" TEXT,
    "treatment" TEXT,
    "certificate_lab" TEXT,
    "certificate_number" TEXT,

    CONSTRAINT "gemstone_details_pkey" PRIMARY KEY ("product_id")
);

-- CreateTable
CREATE TABLE "gemstone_cutting_styles" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gemstone_cutting_styles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gemstone_cutting_style_translations" (
    "id" UUID NOT NULL,
    "cutting_style_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "locale" "Locale" NOT NULL,

    CONSTRAINT "gemstone_cutting_style_translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gemstone_shapes" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "illustration_image_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gemstone_shapes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gemstone_shape_translations" (
    "id" UUID NOT NULL,
    "shape_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "locale" "Locale" NOT NULL,

    CONSTRAINT "gemstone_shape_translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jewelry_details" (
    "product_id" UUID NOT NULL,
    "size" DOUBLE PRECISION NOT NULL,
    "jewelryTypeId" UUID NOT NULL,
    "chain_length_mm" DOUBLE PRECISION,
    "metal_type" TEXT NOT NULL,
    "clasp_type" TEXT,

    CONSTRAINT "jewelry_details_pkey" PRIMARY KEY ("product_id")
);

-- CreateTable
CREATE TABLE "jewelry_types" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "jewelry_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jewelry_type_translations" (
    "id" UUID NOT NULL,
    "jewelryTypeId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "locale" "Locale" NOT NULL,

    CONSTRAINT "jewelry_type_translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "first_name" TEXT NOT NULL,
    "middle_name" TEXT,
    "last_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "hash_password" TEXT NOT NULL,
    "phone_prefix" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "get_notify" BOOLEAN NOT NULL DEFAULT false,
    "google_subject" TEXT,
    "avatar_url" TEXT,
    "birthday" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "hash_password" TEXT NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "product_translations_product_id_locale_key" ON "product_translations"("product_id", "locale");

-- CreateIndex
CREATE UNIQUE INDEX "product_variants_sku_key" ON "product_variants"("sku");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_details_certificate_number_key" ON "gemstone_details"("certificate_number");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_cutting_styles_slug_key" ON "gemstone_cutting_styles"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_cutting_style_translations_locale_cutting_style_id_key" ON "gemstone_cutting_style_translations"("locale", "cutting_style_id");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_cutting_style_translations_locale_name_key" ON "gemstone_cutting_style_translations"("locale", "name");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_shapes_slug_key" ON "gemstone_shapes"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_shape_translations_locale_shape_id_key" ON "gemstone_shape_translations"("locale", "shape_id");

-- CreateIndex
CREATE UNIQUE INDEX "gemstone_shape_translations_locale_name_key" ON "gemstone_shape_translations"("locale", "name");

-- CreateIndex
CREATE UNIQUE INDEX "jewelry_types_slug_key" ON "jewelry_types"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "jewelry_type_translations_locale_jewelryTypeId_key" ON "jewelry_type_translations"("locale", "jewelryTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "jewelry_type_translations_locale_name_key" ON "jewelry_type_translations"("locale", "name");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_google_subject_key" ON "users"("google_subject");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");

-- AddForeignKey
ALTER TABLE "product_translations" ADD CONSTRAINT "product_translations_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gemstone_details" ADD CONSTRAINT "gemstone_details_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gemstone_details" ADD CONSTRAINT "gemstone_details_cutting_style_id_fkey" FOREIGN KEY ("cutting_style_id") REFERENCES "gemstone_cutting_styles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gemstone_details" ADD CONSTRAINT "gemstone_details_shape_id_fkey" FOREIGN KEY ("shape_id") REFERENCES "gemstone_shapes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gemstone_cutting_style_translations" ADD CONSTRAINT "gemstone_cutting_style_translations_cutting_style_id_fkey" FOREIGN KEY ("cutting_style_id") REFERENCES "gemstone_cutting_styles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gemstone_shape_translations" ADD CONSTRAINT "gemstone_shape_translations_shape_id_fkey" FOREIGN KEY ("shape_id") REFERENCES "gemstone_shapes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jewelry_details" ADD CONSTRAINT "jewelry_details_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jewelry_details" ADD CONSTRAINT "jewelry_details_jewelryTypeId_fkey" FOREIGN KEY ("jewelryTypeId") REFERENCES "jewelry_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jewelry_type_translations" ADD CONSTRAINT "jewelry_type_translations_jewelryTypeId_fkey" FOREIGN KEY ("jewelryTypeId") REFERENCES "jewelry_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
