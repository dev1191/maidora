<?php

namespace App\Enums;

enum ContactSubmissionStatus: string
{
    case New = 'new';
    case InReview = 'in_review';
    case Resolved = 'resolved';
    case Archived = 'archived';
}
