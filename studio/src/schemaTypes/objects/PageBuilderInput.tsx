import type {ArrayOfObjectsInputProps} from 'sanity'

/** The available types come from the field schema, so this stays in sync with the insert menu. */
export function PageBuilderInput(props: ArrayOfObjectsInputProps) {
  const types = props.schemaType.of
  const count = props.value?.length || 0

  return (
    <div>
      <div
        style={{
          padding: '16px',
          marginBottom: '16px',
          border: '1px solid #d6d6d6',
          borderRadius: '4px',
        }}
      >
        <strong>{types.length} registered components</strong>
        <p style={{margin: '8px 0', lineHeight: 1.5}}>
          {types.map((type) => type.title || type.name).join(' · ')}
        </p>
        <p style={{margin: 0, lineHeight: 1.5}}>
          {count} {count === 1 ? 'component' : 'components'} on this page. Add the same component
          more than once; each has its own content. Drag to reorder, and use Presentation to preview
          changes.
        </p>
      </div>
      {props.renderDefault(props)}
    </div>
  )
}
