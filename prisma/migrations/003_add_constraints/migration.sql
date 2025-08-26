ALTER TABLE Tasks ADD CONSTRAINT chk_status CHECK (status IN ('Pending', 'In Progress', 'Completed'));
ALTER TABLE FamilyMembers ADD CONSTRAINT chk_role CHECK (role IN ('Parent', 'Child', 'Guardian'));
ALTER TABLE Events ADD CONSTRAINT chk_event_times CHECK (start_time < end_time);