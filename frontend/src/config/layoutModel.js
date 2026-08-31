/**
 * layoutModel.js
 *
 * Cấu hình JSON mặc định cho flexlayout-react.
 * Layout này mô phỏng giao diện LeetCode:
 *   - Cột trái (40%): Tab Mô tả + Tab Note
 *   - Cột phải (60%):
 *       · Hàng trên (60%): Tab Code Editor
 *       · Hàng dưới (40%): Tab Kiểm thử
 */

export const DEFAULT_LAYOUT = {
  global: {
    tabEnableFloat: false,
    tabSetMinWidth: 200,
    tabSetMinHeight: 80,
    borderMinSize: 50,
    // tabEnableRenderOnDemand: true (mặc định) — chỉ render tab đang active.
    // KHÔNG đặt thành false vì sẽ render tất cả tab cùng lúc,
    // khiến Excalidraw (dùng position:absolute) đè lên nội dung tab khác.
    splitterSize: 6,
    splitterExtra: 6,
  },
  borders: [],
  layout: {
    type: 'row',
    weight: 100,
    children: [
      // ─── Cột trái: Mô tả + Note ────────────────────────────────────────
      {
        type: 'tabset',
        id: 'tabset-left',
        weight: 40,
        minWidth: 280,
        children: [
          {
            type: 'tab',
            id: 'tab-desc',
            name: 'Mô tả',
            component: 'description',
            enableClose: false,
          },
          {
            type: 'tab',
            id: 'tab-note',
            name: 'Note',
            component: 'note',
            enableClose: false,
          },
        ],
      },

      // ─── Cột phải: Editor trên + Kiểm thử dưới ────────────────────────
      {
        type: 'row', // Trong flexlayout, row con sẽ tự động xoay chiều so với row cha (tức là thành cột dọc)
        id: 'col-right',
        weight: 60,
        children: [
          {
            type: 'tabset',
            id: 'tabset-editor',
            weight: 60,
            minHeight: 150,
            children: [
              {
                type: 'tab',
                id: 'tab-editor',
                name: 'Code',
                component: 'editor',
                enableClose: false,
              },
            ],
          },
          {
            type: 'tabset',
            id: 'tabset-console',
            weight: 40,
            minHeight: 100,
            children: [
              {
                type: 'tab',
                id: 'tab-testcase',
                name: 'Kiểm thử',
                component: 'testcase',
                enableClose: false,
              },
            ],
          },
        ],
      },
    ],
  },
};
