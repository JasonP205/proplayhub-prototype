import {Routes, Route} from 'react-router-dom';
import { SignInPage } from '@/pages/Auth/SignInPage';
import { SignUpPage } from '@/pages/Auth/SignUpPage';
import { ResetPassword } from '@/pages/Auth/PreResetPassword';
import { UpdatePassword } from '@/pages/Auth/UpdatePassword';
import { ActivateAccountPage } from '@/pages/Auth/ActivateAccountPage';

function AuthApp() {
    return (
        <div>
        <Routes>
            <Route path="signin" element={<SignInPage />} />
            <Route path="signup" element={<SignUpPage />} />
            <Route path="reset-password" element={<ResetPassword />} />   
            <Route path="/update-password" element={<UpdatePassword />} />
            <Route path="/activate-account" element={<ActivateAccountPage />} />
        </Routes>
        </div>
    );
}

export default AuthApp;