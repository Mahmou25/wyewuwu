import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SecurityLock from './SecurityLock';

interface SecurityWrapperProps {
    children: React.ReactNode;
}

const SecurityWrapper: React.FC<SecurityWrapperProps> = ({ children }) => {
    const location = useLocation();
    const [isUnlocked, setIsUnlocked] = useState(false);

    const protectedPaths = ['/inventory', '/inventory-count', '/low-stock', '/treasury', '/settings'];
    const isProtected = protectedPaths.some(path => location.pathname.startsWith(path));

    // Reset lock on every navigation change
    useEffect(() => {
        setIsUnlocked(false);
    }, [location.pathname]);

    if (isProtected && !isUnlocked) {
        return (
            <div className="h-full w-full bg-slate-900">
                <SecurityLock
                    title="الرجاء إدخال رمز التحقق للمتابعة"
                    storageKey="appSecurityKey"
                    onUnlockSuccess={() => setIsUnlocked(true)}
                />
            </div>
        );
    }

    return <>{children}</>;
};

export default SecurityWrapper;
