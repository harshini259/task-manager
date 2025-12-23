create table tasks(
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    task VARCHAR(256) not null,
    completed BOOLEAN not null default FALSE,
    created_time TIMESTAMP not null DEFAULT now(),
    last_updated_time TIMESTAMP NOT NULL DEFAULT NOW(),
    user_id UUID NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

create table users(
   	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(256) NOT NULL UNIQUE,
    user_name VARCHAR(256) NOT NULL
);