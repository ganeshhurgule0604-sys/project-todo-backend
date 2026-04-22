import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ProjectStatus } from './project.enum';

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ name: 'name', type: 'varchar', length: 255, nullable: true })
  name?: string;

  @Column({ type: 'varchar', length: 255 })
  location?: string;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.ACTIVE,
  })
  status?: ProjectStatus;

  @Column({ type: 'text', nullable: true })
  description?: string;
}
