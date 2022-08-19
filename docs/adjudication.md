# Adjudication

`adjudicateOccurrence(lines, coverage)` walks the damage lines of one occurrence and
shares a single per-occurrence deductible AND a single per-occurrence limit across them:
each line draws down whatever deductible is left, then pays up to the remaining limit.
This matches how a per-occurrence deductible actually applies to a multi-part loss.
