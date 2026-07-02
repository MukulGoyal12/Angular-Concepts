using BookSlot.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace BookSlot.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SlotController : ControllerBase
    {

        private readonly SlotContext _context;
        public SlotController(SlotContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult BookSlot(Slot slot)
        {
            _context.Slots.Add(slot);
            _context.SaveChanges();

            return Ok("Slot booked successfully!");
        }

        [HttpGet]
        public IActionResult GetSlots()
        {
            var slots = _context.Slots;
            return Ok(slots);
        }
    }
}
