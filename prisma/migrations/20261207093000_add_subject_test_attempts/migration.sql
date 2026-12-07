CREATE TABLE "SubjectTestAttempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMP(3),
    "durationMinutes" INTEGER NOT NULL,
    "totalQuestions" INTEGER NOT NULL DEFAULT 0,
    "score" INTEGER,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'IN_PROGRESS',

    CONSTRAINT "SubjectTestAttempt_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SubjectTestAnswer" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "selectedOptionId" TEXT,
    "isCorrect" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "SubjectTestAnswer_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SubjectTestAnswer_attemptId_questionId_key"
ON "SubjectTestAnswer"("attemptId", "questionId");

CREATE INDEX "SubjectTestAttempt_userId_startedAt_idx"
ON "SubjectTestAttempt"("userId", "startedAt");

CREATE INDEX "SubjectTestAttempt_subjectId_idx"
ON "SubjectTestAttempt"("subjectId");

CREATE INDEX "SubjectTestAttempt_status_idx"
ON "SubjectTestAttempt"("status");

CREATE INDEX "SubjectTestAnswer_questionId_idx"
ON "SubjectTestAnswer"("questionId");

ALTER TABLE "SubjectTestAttempt"
ADD CONSTRAINT "SubjectTestAttempt_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "SubjectTestAttempt"
ADD CONSTRAINT "SubjectTestAttempt_subjectId_fkey"
FOREIGN KEY ("subjectId") REFERENCES "Subject"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "SubjectTestAnswer"
ADD CONSTRAINT "SubjectTestAnswer_attemptId_fkey"
FOREIGN KEY ("attemptId") REFERENCES "SubjectTestAttempt"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "SubjectTestAnswer"
ADD CONSTRAINT "SubjectTestAnswer_questionId_fkey"
FOREIGN KEY ("questionId") REFERENCES "Question"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "SubjectTestAnswer"
ADD CONSTRAINT "SubjectTestAnswer_selectedOptionId_fkey"
FOREIGN KEY ("selectedOptionId") REFERENCES "QuestionOption"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "SubjectTestQuestion" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "SubjectTestQuestion_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SubjectTestQuestion_attemptId_questionId_key"
ON "SubjectTestQuestion"("attemptId", "questionId");

CREATE UNIQUE INDEX "SubjectTestQuestion_attemptId_order_key"
ON "SubjectTestQuestion"("attemptId", "order");

CREATE INDEX "SubjectTestQuestion_questionId_idx"
ON "SubjectTestQuestion"("questionId");

ALTER TABLE "SubjectTestQuestion"
ADD CONSTRAINT "SubjectTestQuestion_attemptId_fkey"
FOREIGN KEY ("attemptId") REFERENCES "SubjectTestAttempt"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "SubjectTestQuestion"
ADD CONSTRAINT "SubjectTestQuestion_questionId_fkey"
FOREIGN KEY ("questionId") REFERENCES "Question"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
