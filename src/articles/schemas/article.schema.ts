import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ArticleDocument = HydratedDocument<Article>;

@Schema({ timestamps: true })
export class Article {
  @Prop({ required: true, index: 'text' })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true, index: true })
  author: string;

  @Prop({ default: '' })
  summary?: string;

  @Prop({ type: [String], default: [] })
  tags?: string[];

  @Prop({ default: false, index: true })
  isDeleted?: boolean;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
ArticleSchema.index({ title: 'text', content: 'text' });