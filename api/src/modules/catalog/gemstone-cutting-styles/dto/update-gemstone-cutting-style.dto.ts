import { PartialType } from '@nestjs/mapped-types';
import { CreateGemstoneCuttingStyleDto } from './create-gemstone-cutting-style.dto.js';

export class UpdateGemstoneCuttingStyleDto extends PartialType(CreateGemstoneCuttingStyleDto) {}
