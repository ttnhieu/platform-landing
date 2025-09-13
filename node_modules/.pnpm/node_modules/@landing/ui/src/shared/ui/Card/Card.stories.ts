import type { Meta, StoryObj } from "@storybook/vue3";
import Card from "./Card.vue"; // Trỏ đến component thật của bạn

const meta = {
  title: "Shared/Card", // Tên hiển thị trên sidebar của Storybook
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    // Định nghĩa các control trên Storybook UI
    title: { control: "text", description: "Tiêu đề của thẻ" },
    imageUrl: { control: "text", description: "URL hình ảnh của thẻ" },
    // Định nghĩa control cho slot mặc định
    default: {
      control: "text",
      description: "Nội dung chính bên trong thẻ (qua slot)",
    },
  },
  // Cung cấp giá trị mặc định cho slot
  render: (args) => ({
    components: { Card },
    setup() {
      return { args };
    },
    template: `
      <Card :title="args.title" :imageUrl="args.imageUrl">
        ${args.default}
      </Card>
    `,
  }),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// --- Các trạng thái của Card ---

export const Default: Story = {
  args: {
    title: "Card Mặc định",
    default:
      "Đây là nội dung được truyền vào qua slot mặc định. Bạn có thể thay đổi nó trong mục Controls.",
  },
};

export const WithImage: Story = {
  args: {
    title: "Card Có Hình Ảnh",
    imageUrl:
      "https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg",
    default: "Nội dung của thẻ có hình ảnh ở phía trên.",
  },
};

export const NoTitle: Story = {
  args: {
    // Không có title
    default:
      "Thẻ này không có tiêu đề, chỉ có nội dung. Phù hợp để hiển thị các đoạn trích dẫn hoặc thông tin ngắn.",
  },
};

export const CustomHTMLContent: Story = {
  name: "Nội dung HTML tùy chỉnh", // Đặt lại tên hiển thị cho story
  render: (args) => ({
    components: { Card },
    setup() {
      return { args };
    },
    template: `
          <Card :title="args.title" :imageUrl="args.imageUrl">
            <p>Bạn có thể truyền cả <strong>HTML</strong> phức tạp vào đây.</p>
            <ul class="list-disc list-inside mt-2">
                <li>Mục 1</li>
                <li>Mục 2</li>
            </ul>
          </Card>
        `,
  }),
  args: {
    title: "Thẻ với HTML",
  },
};
