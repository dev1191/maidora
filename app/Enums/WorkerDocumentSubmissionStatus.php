<?php

namespace App\Enums;

enum WorkerDocumentSubmissionStatus: string
{
    case Missing = 'missing';
    case Pending = 'pending';
    case Approved = 'approved';
    case Rejected = 'rejected';
    case Expired = 'expired';
}
