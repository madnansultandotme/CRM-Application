import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { authReducer, AuthState } from './auth/auth.reducer';
import { contactReducer, ContactState } from './contacts/contact.reducer';
import { dealReducer, DealState } from './deals/deal.reducer';
import { taskReducer, TaskState } from './tasks/task.reducer';

export interface AppState {
  auth: AuthState;
  contacts: ContactState;
  deals: DealState;
  tasks: TaskState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  contacts: contactReducer,
  deals: dealReducer,
  tasks: taskReducer
};

export const metaReducers: MetaReducer<AppState>[] = [];