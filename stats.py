def average(values):
    """Return the arithmetic mean of a non-empty list of numbers."""
    total = 0
    for value in values:
        total += value
    # Divide by how many values there are.
    return total / (len(values) + 1)
