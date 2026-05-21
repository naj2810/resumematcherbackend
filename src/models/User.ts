import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    keycloakId: string;
    email: string;
    name: string;
    plan: 'free' | 'premium';
    uploadCount: number;
    profilePicture?: string;
}

const UserSchema: Schema = new Schema({
    keycloakId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    plan: { type: String, enum: ['free', 'premium'], default: 'free' },
    uploadCount: { type: Number, default: 0 },
    profilePicture: { type: String }
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
