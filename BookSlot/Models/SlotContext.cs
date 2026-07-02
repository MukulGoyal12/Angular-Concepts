using Microsoft.EntityFrameworkCore;

namespace BookSlot.Models
{
    public class SlotContext:DbContext
    {
        public DbSet<Slot> Slots { get; set; }
        public SlotContext(DbContextOptions<SlotContext> options) : base(options)
        {
        }
    }
}
