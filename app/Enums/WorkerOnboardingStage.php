<?php

namespace App\Enums;

enum WorkerOnboardingStage: string
{
    case Applied = 'applied';
    case Screening = 'screening';
    case Documents = 'documents';
    case Verification = 'verification';
    case Training = 'training';
    case ReadyForApproval = 'ready_for_approval';
    case Approved = 'approved';
    case Activated = 'activated';
    case Probation = 'probation';
    case Rejected = 'rejected';
    case Withdrawn = 'withdrawn';
}
