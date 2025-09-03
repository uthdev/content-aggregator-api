import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { InteractionType } from '../../common/enums/interaction-type.enum';

export type InteractionDocument = HydratedDocument<Interaction>;

@Schema({ timestamps: true })
export class Interaction {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  user: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Article', required: true, index: true })
  article: Types.ObjectId;

  @Prop({ type: String, enum: Object.values(InteractionType), required: true, index: true })
  interactionType: InteractionType;
}

export const InteractionSchema = SchemaFactory.createForClass(Interaction);
InteractionSchema.index({ user: 1, article: 1, interactionType: 1, createdAt: -1 });