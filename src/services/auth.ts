export type User = {
    email: string;
    username: string;
};

export const loadUser = (): User | null => {
    const stored = localStorage.getItem('vgame_user');
    return stored ? JSON.parse(stored) : null;
};

export const saveUser = (user: User) => {
    localStorage.setItem('vgame_user', JSON.stringify(user));
};

export const logoutUser = () => {
    localStorage.removeItem('vgame_user');
};
