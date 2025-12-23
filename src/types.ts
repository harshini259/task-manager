interface Task {
    id: string;
    name: string;
    completed: boolean;
    created_time?: Date;
    last_update_time?: Date;
    user_id?: string;
}

interface User {
    id: string;
    user_name: string;
    email: string;
}

export type {Task, User};