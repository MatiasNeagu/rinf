CREATE TYPE user_role AS ENUM (
  'HR',
  'MANAGER',
  'FINANCE',
  'IT'
);

CREATE TYPE hardware_tier AS ENUM (
  'STANDARD',
  'PREMIUM'
);

CREATE TYPE onboarding_status AS ENUM (
  'PENDING_MANAGER_REVIEW',
  'PENDING_FINANCE_REVIEW',
  'PENDING_IT_REVIEW',
  'NEEDS_REWORK',
  'COMPLETED'
);

CREATE TYPE approval_action AS ENUM (
  'APPROVE',
  'REJECT',
  'RESUBMIT'
);

CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) UNIQUE NOT NULL,
  role       user_role NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE onboarding_requests (
  id            SERIAL PRIMARY KEY,
  employee_name VARCHAR(100) NOT NULL,
  job_title     VARCHAR(100) NOT NULL,
  start_date    DATE NOT NULL,
  hardware_tier hardware_tier NOT NULL,
  status        onboarding_status NOT NULL DEFAULT 'PENDING_MANAGER_REVIEW',
  created_by    INTEGER REFERENCES users(id),
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE approval_history (
  id           SERIAL PRIMARY KEY,
  request_id   INTEGER NOT NULL REFERENCES onboarding_requests(id),
  performed_by INTEGER NOT NULL REFERENCES users(id),
  action       approval_action NOT NULL,
  from_status  onboarding_status NOT NULL,
  to_status    onboarding_status NOT NULL,
  comment      TEXT,
  created_at   TIMESTAMP DEFAULT NOW()
);
