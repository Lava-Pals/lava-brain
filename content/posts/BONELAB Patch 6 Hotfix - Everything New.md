---
tags:
  - news
categories:
  - "[[UltEvents]]"
  - "[[Posts]]"
  - "[[Bonelab]]"
authors:
  - "[[bugobug]]"
  - "[[fizzyhex|reviewed by fizzyhex]]"
---
The [[Bonelab Patch 6 Hotfix]] has been released! It contains security patches, an upgrade to the [[UltEvents]] package with new utilities, and some changes to be aware of to ensure your mods are using the best available tools.

## What's new for UltEvents?

* We've officially upgraded to UltEvents 3! What does this mean?
	 - We can directly edit fields, private or public
	 - Constructors have been fixed
	 - New UI
* UltEvent Holders now include an InvokeIf(bool condition)
* Return value filtering has been changed and is not as strict anymore. You can now use any system `object` as a return value for any argument as well as anything your argument type inherits or is inherited by like normal. (For example, you can now plug in a `Component` for an argument that requires a `Rigidbody`)

With this update, Cam at SLZ added a whole bunch of new helpers directly to be used in UltEvents to allow things that were either extremely complicated, performance heavy or just impossible.
## New Utilities

### Value Holders

Like variables, value holders allow us to store any value, a full list of added holders:

**Included Value Holders**
- Bool Holder
- Float Holder
- Int Holder
- String Holder
- Vector2 Holder
- Vector3 Holder
- Quaternion Holder
- Object Holder (`UnityEngine.Object`)
- System Object Holder
	- Allows you to store any object, but it is not serialized.
	- This holder also implements a special method to set from an Array.

### List Holders

List holders provide an official way to store and modify lists/arrays.

You can:
-  Convert to and from arrays.
- Loop over values with `ForEachEvent` - triggering an event for each item in the list.
- Set or get values by their index.

**Included List Holders**
- Bool List Holder
- Float List Holder
- Int List Holder
- String List Holder
- Vector2 List Holder
- Vector3 List Holder
- Quaternion List Holder
- Object List Holder (`UnityEngine Object`)
- System Object List Holder (Allows to store any value, not serialized).
	- Allows you to store any object, but it is not serialized.
	- This holder also implements a special method to set from an Array.

### Operators

Operators is a base UltEvents class, shipping with UltEvents 3. It was heavily modified to include things to help us modders. The class includes math operations between common types (including Unity ones such as Vector3) and equality checks.

### Accessors

Accessors, as the name suggests, includes helper methods to access values we can't normally access. For example, we are able to use get individual axes of off Vector2s, Vector3s and Quaternions. We can also get and set array elements as well as a few other useful methods (Go try them out!).

### Reflectors

![[reflectors.png]]

The new Reflectors class allows us to run methods on `targets` by passing them as arguments.

It also contains methods to access fields on any object.

This update includes heavy security fixes, blocking dangerous types that could lead to exploits or enable malicious calls. One of those types happens to be `System.Type`.

> [!INFO] How does this affect us?
> 
> 
> Since `System.Type` is completely blocked, we cannot use `Type.GetType()` anymore. This method is crucial for higher-level UltEvents.
> 
> This is where we refer to the `Reflectors` class. It includes a safe implementation of `GetType()` that allows us to get non-blocked types. This is required for the method invoking mentioned above.
> 
> For a full breakdown, check out [[Calling Arbitrary Methods with Reflectors]].
> 
## UltUtils Update

To assist with calling methods, we've updated our unofficial [UltUtils](https://github.com/Lava-Pals/ult-utils)  package with new UI! It makes this process super quick and easy while keeping performance in mind.

The Method Generation Wizard automates everything required to call methods: resolving parameter types, creating the parameter arrays and caching the MethodInfo.

Right click any `UltEvent` and then navigate to `Ult Utils -> Generate Method (Wizard)`:

![[UltUtils.png]]

![[MethodGenWizard.png]]
