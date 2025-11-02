import { test, expect } from '@playwright/test';

test.describe('Nicole Portfolio - Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads homepage and displays navigation', async ({ page }) => {
    // Check page loads
    await expect(page).toHaveTitle(/Nicole/);
    
    // Check navigation exists
    await expect(page.getByRole('navigation')).toBeVisible();
    
    // Check navigation links
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Bio' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Resume' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('homepage contains hero section with CTAs', async ({ page }) => {
    // Check hero content
    await expect(page.getByRole('heading', { name: 'Nicole' })).toBeVisible();
    await expect(page.getByText('Actor • Musical Theatre • Dance')).toBeVisible();
    
    // Check primary CTAs
    await expect(page.getByRole('link', { name: 'View Résumé' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Email Nicole' })).toBeVisible();
  });

  test('navigation works across all pages', async ({ page }) => {
    // Test Bio page
    await page.getByRole('link', { name: 'Bio' }).click();
    await expect(page).toHaveURL(/.*bio/);
    await expect(page.getByRole('heading', { name: 'About Nicole' })).toBeVisible();
    
    // Test Contact page
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/.*contact/);
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();
    
    // Test Resume page (will be implemented)
    await page.getByRole('link', { name: 'Resume' }).click();
    await expect(page).toHaveURL(/.*resume/);
    
    // Return to homepage
    await page.getByRole('link', { name: 'Nicole' }).click();
    await expect(page).toHaveURL('/');
  });

  test('contact page has email functionality', async ({ page }) => {
    await page.goto('/contact');
    
    // Check email link exists
    await expect(page.getByRole('link', { name: /nicole\.actor@email\.com/ })).toBeVisible();
    
    // Check copy button exists
    await expect(page.getByRole('button', { name: 'Copy Email' })).toBeVisible();
  });

  test('footer contains key CTAs', async ({ page }) => {
    // Check footer exists and has CTA
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByText('Open to Representation & Bookings')).toBeVisible();
    
    // Check footer links
    await expect(page.getByRole('link', { name: 'Email Nicole' }).last()).toBeVisible();
    await expect(page.getByRole('link', { name: 'View Résumé' }).last()).toBeVisible();
  });

  test('responsive design works on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check mobile navigation
    await expect(page.getByRole('navigation')).toBeVisible();
    
    // Check mobile hero layout
    await expect(page.getByRole('heading', { name: 'Nicole' })).toBeVisible();
    
    // Check CTAs are still accessible
    await expect(page.getByRole('link', { name: 'View Résumé' })).toBeVisible();
  });

  test('accessibility - keyboard navigation', async ({ page }) => {
    // Tab through navigation
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Nicole' })).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Home' })).toBeFocused();
    
    // Test skip to content (if implemented)
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Ensure CTAs are keyboard accessible
    const resumeButton = page.getByRole('link', { name: 'View Résumé' });
    await resumeButton.focus();
    await expect(resumeButton).toBeFocused();
  });

  test('performance - key resources load quickly', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Should load in under 3 seconds (generous for development)
    expect(loadTime).toBeLessThan(3000);
    
    // Check that critical content is visible
    await expect(page.getByRole('heading', { name: 'Nicole' })).toBeVisible();
    await expect(page.getByText('Actor • Musical Theatre • Dance')).toBeVisible();
  });
});