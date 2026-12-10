# Money represents one amount of money as whole paise.
#
# One rupee is 100 paise. That is the only conversion in this file, and
# every amount in the app goes through this class, so totals can never
# drift by a few paise and no part of the app invents its own conversion.
# Rupees appear only when showing an amount on screen, never in storage
# or in maths.
class Money
  include Comparable

  attr_reader :paise

  def initialize(paise)
    unless paise.is_a?(Integer)
      raise ArgumentError, "paise must be a whole number, got #{paise.inspect}"
    end

    @paise = paise
  end

  def self.zero
    new(0)
  end

  def self.from_rupees(rupees)
    unless rupees.is_a?(Integer)
      raise ArgumentError, "rupees must be a whole number, got #{rupees.inspect}"
    end

    new(rupees * 100)
  end

  def self.from_paise(paise)
    new(paise)
  end

  def +(other)
    Money.new(paise + other.paise)
  end

  def -(other)
    Money.new(paise - other.paise)
  end

  def <=>(other)
    paise <=> other.paise
  end

  def ==(other)
    other.is_a?(Money) && paise == other.paise
  end

  # Amount in rupees, for display only. Maths always uses paise.
  def to_rupees
    paise / 100.0
  end

  # Indian-style display, e.g. Rs. 10,11,00,000.00
  def format_inr
    whole_rupees = paise / 100
    remainder = paise % 100
    "\u20B9#{group_indian(whole_rupees.to_s)}.#{remainder.to_s.rjust(2, "0")}"
  end

  private

  # Indian digit grouping: the last three digits stay together,
  # then groups of two, e.g. 101100000 -> 10,11,00,000.
  def group_indian(digits)
    return digits if digits.length <= 3

    last_three = digits[-3, 3]
    rest = digits[0...-3]
    grouped_rest = rest.reverse.scan(/.{1,2}/).join(",").reverse
    "#{grouped_rest},#{last_three}"
  end
end
