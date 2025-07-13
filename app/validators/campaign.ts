import vine from '@vinejs/vine'

export default vine.compile(
  vine.object({
    name: vine.string().minLength(2).maxLength(100),
    system: vine.string().in(['dnd5e']),
  })
)
