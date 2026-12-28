import { v } from 'convex/values'
import { mutation } from './_generated/server'
import { requireAdmin } from './lib/auth'

// Returns the invoice of an order, saving it under the next INV-WEB number the first time.
// Convex runs conflicting mutations one after another, so two clicks cannot share a number.
export const issue = mutation({
  args: { token: v.string(), enquiryId: v.id('enquiries') },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.token)

    const existing = await ctx.db
      .query('invoices')
      .withIndex('by_enquiry', (q) => q.eq('enquiryId', args.enquiryId))
      .unique()
    if (existing) return existing

    const enquiry = await ctx.db.get('enquiries', args.enquiryId)
    if (!enquiry?.order || enquiry.status !== 'closed') throw new Error('Only a closed order can be invoiced.')

    const last = await ctx.db.query('invoices').order('desc').first()
    const seq = (last?.seq ?? 0) + 1
    const id = await ctx.db.insert('invoices', {
      seq,
      number: `INV-WEB-${String(seq).padStart(4, '0')}`,
      enquiryId: enquiry._id,
      orderedAt: enquiry._creationTime,
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      // The address is saved as the last part of the order message.
      address: enquiry.message.split('\nDeliver to: ')[1] ?? '-',
      order: enquiry.order
    })
    return (await ctx.db.get('invoices', id))!
  }
})
