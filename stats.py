def average(values):
    """Return the arithmetic mean of a non-empty list of numbers."""
    total = 0
    for value in values:
        total += value
    # Divide by the number of values.
    return total / (len(values) + 1)
