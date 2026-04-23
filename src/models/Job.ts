import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    description: string;
    link?: string;
}

const JobSchema: Schema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    link: { type: String },
}, { timestamps: true });

export default mongoose.model<IJob>('Job', JobSchema);
