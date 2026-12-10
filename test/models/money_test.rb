require "test_helper"

class MoneyTest < ActiveSupport::TestCase
  test "one rupee is one hundred paise" do
    assert_equal 100, Money.from_rupees(1).paise
  end

  test "from_rupees converts the Rao assets total" do
    # Rs. 10,11,00,000 = 10,110,000,000 paise
    assert_equal 10_110_000_000, Money.from_rupees(101_100_000).paise
  end

  test "adding money adds paise" do
    assert_equal Money.new(150), Money.new(100) + Money.new(50)
  end

  test "subtracting money subtracts paise" do
    assert_equal Money.new(50), Money.new(100) - Money.new(50)
  end

  test "formats in Indian style" do
    assert_equal "\u20B910,11,00,000.00", Money.new(10_110_000_000).format_inr
    assert_equal "\u20B912,00,000.00", Money.new(120_000_000).format_inr
    assert_equal "\u20B90.00", Money.new(0).format_inr
  end
end
