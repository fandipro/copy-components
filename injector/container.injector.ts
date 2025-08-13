import 'reflect-metadata';
import { Container } from 'inversify';
import { IMainViewModel, MainViewModel } from '@/lib/main/view-model/main-view-model';
import { MainType } from './type.injector';

const container = new Container()

container.bind<IMainViewModel>(MainType.ViewModel).to(MainViewModel)

export default container;