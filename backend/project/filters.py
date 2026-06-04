TEXT_FILTERS = [
    "exact",
    "icontains",
    "istartswith",
    "iexact",
    "contains",
    "endswith",
    "iendswith",
]

DATE_FILTERS = [
    "exact",
    "gte",
    "lte",
    "range",
]

PASTEBIN_FILTER_FIELDS = {
    "id": ["exact"],
    "title": TEXT_FILTERS,
    "text": TEXT_FILTERS,
    "date_of_creation": DATE_FILTERS,
    "visible": ["exact"],
    "expire_after": ["exact"],
    "date_of_expiry": DATE_FILTERS,
    "author": ["exact"],
    "language": ["exact"],
    "author__username": TEXT_FILTERS,
}
