import { Alert, Badge, Button, Card, Checkbox, SelectField, Skeleton, Spinner, TextAreaField, TextField } from '@neoui/react';
import '@neoui/react/styles.css';

/** Development-only example showing the public API and app-owned copy. */
export function ConsumerExample() {
  return <Card>
    <h2>NeoUI consumer example</h2>
    <Alert tone="info">All text comes from the consuming application.</Alert>
    <Badge tone="success">Ready</Badge>
    <form>
      <TextField label="Name" name="name" required hint="Enter a display name." />
      <TextAreaField label="Notes" name="notes" />
      <SelectField label="Status" name="status"><option value="ready">Ready</option></SelectField>
      <Checkbox label="I have reviewed this information" />
      <Button type="submit">Save</Button>
      <Button type="button" loading loadingLabel="Saving…">Save</Button>
      <Spinner label="Loading records" />
      <Skeleton style={{ width: '100%', height: 20 }} />
    </form>
  </Card>;
}
