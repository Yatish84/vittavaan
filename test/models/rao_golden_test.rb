require "test_helper"
require "yaml"

# The golden check. The Rao household is a made-up family with known
# totals, used as an answer sheet: if the code is right, the totals must
# match exactly. See the correction note in docs/milestone-0.md for why
# only the assets total and the original loan principals are asserted
# here - the amount still owed needs the loan maths ported and checked
# first, and that belongs to the liabilities milestone.
class RaoGoldenTest < ActiveSupport::TestCase
  setup do
    # Lives in test/data, not test/fixtures: Rails treats every file in
    # test/fixtures as database test data, and this plain list is not that.
    @rao = YAML.load_file(Rails.root.join("test/data/rao_household.yml"))
  end

  test "Rao household assets total matches the known total" do
    total = @rao["holdings"]
      .map { |h| Money.new(h["value_paise"]) }
      .reduce(Money.zero, :+)

    # Rs. 10,11,00,000 = 10,110,000,000 paise
    assert_equal 10_110_000_000, total.paise
    assert_equal "\u20B910,11,00,000.00", total.format_inr
  end

  test "Rao original loan principals total matches the known sum" do
    total = @rao["liabilities"]
      .map { |l| Money.new(l["original_principal_paise"]) }
      .reduce(Money.zero, :+)

    # Rs. 4,10,99,489 = 4,109,948,900 paise. This is what was originally
    # borrowed, not what is still owed.
    assert_equal 4_109_948_900, total.paise
  end
end
