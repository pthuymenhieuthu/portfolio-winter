# Project responsive check — 4 December 2026

Checked 13 project routes at widths 320, 390, 600, 870 and 1440px (65 combinations): Affina P1/P2, MedHunt, 4Oranges, Zoan, Pizzy, Chande, TrueProfit, EdTech, Graphics, Cake, Lollypop and McDonald's kiosk.

The Affina brand application desktop preview trigger retained desktop grid row 3 at the mobile breakpoint. The consultation phone also occupied row 3, causing the overlap reported in the user's screenshot. The mobile trigger now uses row 4 and the full content width.

Validation: all 65 routes loaded successfully, with no detected document horizontal overflow or visible heading/body/link/control content crossing the viewport. Affina application geometry was also checked at 320, 390, 414, 600 and 601px with touch/mobile emulation. The consultation phone and desktop preview have a 40px gap at mobile sizes and remain separated above the breakpoint. The corrected 320/390px application sections were visually inspected.

These are Chromium viewport/touch-emulation checks, not tests on a physical iPhone or Safari. Intentional clipped device content, decorative hero content and scrollable previews were excluded from the overflow findings. The scan does not prove that every possible interactive state is defect-free.
