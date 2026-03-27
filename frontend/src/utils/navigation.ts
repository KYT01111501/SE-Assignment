import type {NavigateFunction} from 'react-router-dom';
import ROUTES from './routes';

export const goToLogin = (navigate: NavigateFunction) => navigate(ROUTES.LOGIN);
export const goToChangePassword = (navigate: NavigateFunction) => navigate(ROUTES.CHANGE_PASSWORD);
export const gotoTutorDashboard = (navigate: NavigateFunction) => navigate(ROUTES.TUTOR_DASHBOARD);