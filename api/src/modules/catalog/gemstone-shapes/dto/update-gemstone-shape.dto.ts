import { PartialType } from '@nestjs/mapped-types';
import { CreateGemstoneShapeDto } from './create-gemstone-shape.dto.js';

export class UpdateGemstoneShapeDto extends PartialType(CreateGemstoneShapeDto) {}
