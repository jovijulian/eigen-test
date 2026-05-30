import { Model } from '../../config/database'; 
import type { ModelClass, Transaction } from 'objection'; 

export class BaseRepository<T extends Model> {
    constructor(protected model: ModelClass<T>) {}

    async findAll(trx?: Transaction): Promise<T[]> {
        return this.model.query(trx) as unknown as Promise<T[]>;
    }

    async findById(id: string | number, trx?: Transaction): Promise<T | undefined> {
        return this.model.query(trx).findById(id) as unknown as Promise<T | undefined>;
    }

    async create(payload: Partial<T>, trx?: Transaction): Promise<T> {
        return this.model.query(trx).insert(payload) as unknown as Promise<T>;
    }

    async update(id: string | number, payload: Partial<T>, trx?: Transaction): Promise<T> {
        return this.model.query(trx).patchAndFetchById(id, payload) as unknown as Promise<T>;
    }
}