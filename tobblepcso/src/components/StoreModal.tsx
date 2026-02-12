import { Modal, Stack, Paper, Group, Title, Badge, Text } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'
import '../App.css'

interface Store { id: string; name: string; address: string; city: string }

interface StoreModalProps {
  opened: boolean
  onClose: () => void
  stores: Store[]
  onSelectStore: (store: Store) => void
}

export default function StoreModal({ opened, onClose, stores, onSelectStore }: StoreModalProps) {
  return (
    <Modal opened={opened} onClose={onClose} title="Válassz üzletet" size="lg" centered>
      <Stack gap="md">
        {stores.map((s) => (
          <Paper
            key={s.id}
            className="modal-store-item"
            p="md"
            radius="md"
            withBorder
            onClick={() => {
              onSelectStore(s)
              onClose()
            }}
          >
            <Group justify="space-between" mb={8}>
              <Title order={5}>{s.name}</Title>
              <Badge>{s.city}</Badge>
            </Group>
            <Group gap="xs">
              <IconMapPin size={16} className="icon-blue" />
              <Text size="sm">{s.address}</Text>
            </Group>
          </Paper>
        ))}
      </Stack>
    </Modal>
  )
}
