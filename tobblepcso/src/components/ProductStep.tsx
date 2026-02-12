import { Card, Group, Text, Badge, SimpleGrid, Paper, Title } from '@mantine/core'

interface Product { id: string; name: string; price: number }

interface ProductStepProps {
  products: Product[]
  selectedProduct: Product | null
  onSelectProduct: (product: Product) => void
}

export default function ProductStep({ products, selectedProduct, onSelectProduct }: ProductStepProps) {
  return (
    <div>
      <Title order={3} mb={20}>Termékkatalógus</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mb={30}>
        {products.map((p) => (
          <Paper
            key={p.id}
            p="lg"
            radius="md"
            withBorder
            onClick={() => onSelectProduct(p)}
            style={{
              cursor: 'pointer',
              border: selectedProduct?.id === p.id ? '2px solid #667eea' : '1px solid #dee2e6',
              backgroundColor: selectedProduct?.id === p.id ? '#f0f9ff' : '#ffffff',
              transition: 'all 0.3s ease',
              boxShadow: selectedProduct?.id === p.id ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none'
            }}
          >
            <Group justify="space-between" mb={10}>
              <Badge 
                color={selectedProduct?.id === p.id ? 'violet' : 'gray'}
                variant={selectedProduct?.id === p.id ? 'filled' : 'light'}
                size="lg"
              >
                {selectedProduct?.id === p.id ? '✓ Kiválasztva' : 'Válassz'}
              </Badge>
            </Group>
            <Text fw={selectedProduct?.id === p.id ? 700 : 600} mb={5} size={selectedProduct?.id === p.id ? 'lg' : 'md'}>{p.name}</Text>
            <Text size="xl" c="blue" fw={700}>{p.price.toLocaleString('hu-HU')} Ft</Text>
          </Paper>
        ))}
      </SimpleGrid>
      {selectedProduct && (
        <Card 
          p="md" 
          radius="md"
          style={{
            backgroundColor: '#e7f5ff',
            border: '2px solid #667eea',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
          }}
        >
          <Group justify="space-between">
            <div>
              <Text fw={600} c="blue">✓ Kiválasztott termék:</Text>
              <Text fw={500}>{selectedProduct.name}</Text>
            </div>
            <Text size="lg" c="blue" fw={700}>{selectedProduct.price.toLocaleString('hu-HU')} Ft</Text>
          </Group>
        </Card>
      )}
    </div>
  )
}
